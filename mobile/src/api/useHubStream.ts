import { HubConnectionBuilder, HubConnectionState } from "@microsoft/signalr";
import { useEffect, useState } from "react";
import { useSettings } from "../settings/store";
import { describeHubConnect, describeHubStream, type Problem } from "./messages";

export type StreamStatus = "connecting" | "live" | "reconnecting";

export const streamStatusText: Record<StreamStatus, string> = {
  connecting: "Ansluter…",
  live: "Live · uppdateras varannan sekund",
  reconnecting: "Återansluter…",
};

export function useHubStream<T>(method: string, arg?: string, enabled = true) {
  const { apiKey, baseUrl } = useSettings();
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<StreamStatus>("connecting");
  const [problem, setProblem] = useState<Problem | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const connection = new HubConnectionBuilder()
      .withUrl(`${baseUrl}/hubs/metrics`, { headers: { "X-Api-Key": apiKey } })
      .withAutomaticReconnect()
      .build();
    let stopped = false;

    function subscribe() {
      const args = arg === undefined ? [] : [arg];

      connection.stream<T>(method, ...args).subscribe({
        next: (next) => {
          setData(next);
          setStatus("live");
        },
        error: (err) => {
          const failure = describeHubStream(err);
          if (failure) {
            setProblem(failure);
          } else if (!stopped && connection.state === HubConnectionState.Connected) {
            setProblem({ message: "Strömmen avbröts.", remedy: "retry" });
          }
        },
        complete: () => {},
      });
    }

    connection.onreconnecting(() => setStatus("reconnecting"));
    connection.onreconnected(() => {
      setProblem(null);
      subscribe();
    });
    connection.onclose(() => {
      if (!stopped) {
        setProblem({ message: "Tappade kontakten med servern.", remedy: "retry" });
      }
    });

    async function connect() {
      try {
        await connection.start();
        subscribe();
      } catch (err) {
        setProblem(describeHubConnect(err));
      }
    }

    connect();

    return () => {
      stopped = true;
      connection.stop();
      setStatus("connecting");
    };
  }, [apiKey, baseUrl, method, arg, enabled, attempt]);

  const retry = () => {
    setProblem(null);
    setAttempt((previous) => previous + 1);
  };

  return { data, status, problem, retry };
}

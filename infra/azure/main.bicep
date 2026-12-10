targetScope = 'subscription'

param location string = 'swedencentral'
param environmentName string = 'test'
param adminPublicKey string

var tags = {
  environment: environmentName
  project: 'dockerhandler'
  managedBy: 'bicep'
}

resource rg 'Microsoft.Resources/resourceGroups@2024-03-01' = {
  name: 'rg-dc-${environmentName}'
  location: location
  tags: tags
}

module vm 'vm.bicep' = {
  name: 'vm'
  scope: rg
  params: {
    environmentName: environmentName
    adminPublicKey: adminPublicKey
    tags: tags
  }
}

output publicIp string = vm.outputs.publicIp

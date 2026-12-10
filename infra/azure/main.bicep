targetScope = 'subscription'

param location string = 'swedencentral'
param resourceGroupName string = 'rg-test-dc-bicep'
param adminPublicKey string

resource rg 'Microsoft.Resources/resourceGroups@2024-03-01' = {
  name: resourceGroupName
  location: location
}

module vm 'vm.bicep' = {
  name: 'vm'
  scope: rg
  params: {
    adminPublicKey: adminPublicKey
  }
}

import assert from "assert";
import { 
  TestHelpers,
  InitializableImmutableAdminUpgradeabilityProxy_Supply
} from "generated";
const { MockDb, InitializableImmutableAdminUpgradeabilityProxy } = TestHelpers;

describe("InitializableImmutableAdminUpgradeabilityProxy contract Supply event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for InitializableImmutableAdminUpgradeabilityProxy contract Supply event
  const event = InitializableImmutableAdminUpgradeabilityProxy.Supply.createMockEvent({/* It mocks event fields with default values. You can overwrite them if you need */});

  it("InitializableImmutableAdminUpgradeabilityProxy_Supply is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await InitializableImmutableAdminUpgradeabilityProxy.Supply.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualInitializableImmutableAdminUpgradeabilityProxySupply = mockDbUpdated.entities.InitializableImmutableAdminUpgradeabilityProxy_Supply.get(
      `${event.chainId}_${event.block.number}_${event.logIndex}`
    );

    // Creating the expected entity
    const expectedInitializableImmutableAdminUpgradeabilityProxySupply: InitializableImmutableAdminUpgradeabilityProxy_Supply = {
      id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
      reserve: event.params.reserve,
      user: event.params.user,
      onBehalfOf: event.params.onBehalfOf,
      amount: event.params.amount,
      referralCode: event.params.referralCode,
    };
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(actualInitializableImmutableAdminUpgradeabilityProxySupply, expectedInitializableImmutableAdminUpgradeabilityProxySupply, "Actual InitializableImmutableAdminUpgradeabilityProxySupply should be the same as the expectedInitializableImmutableAdminUpgradeabilityProxySupply");
  });
});

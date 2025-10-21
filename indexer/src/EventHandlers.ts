/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import {
  InitializableImmutableAdminUpgradeabilityProxy,
  InitializableImmutableAdminUpgradeabilityProxy_Supply,
  InitializableImmutableAdminUpgradeabilityProxy_Withdraw,
} from "generated";

InitializableImmutableAdminUpgradeabilityProxy.Supply.handler(async ({ event, context }) => {
  const entity: InitializableImmutableAdminUpgradeabilityProxy_Supply = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    reserve: event.params.reserve,
    user: event.params.user,
    onBehalfOf: event.params.onBehalfOf,
    amount: event.params.amount,
    referralCode: event.params.referralCode,
  };

  context.InitializableImmutableAdminUpgradeabilityProxy_Supply.set(entity);
});

InitializableImmutableAdminUpgradeabilityProxy.Withdraw.handler(async ({ event, context }) => {
  const entity: InitializableImmutableAdminUpgradeabilityProxy_Withdraw = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    reserve: event.params.reserve,
    user: event.params.user,
    to: event.params.to,
    amount: event.params.amount,
  };

  context.InitializableImmutableAdminUpgradeabilityProxy_Withdraw.set(entity);
});

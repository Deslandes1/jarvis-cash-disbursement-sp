// Common contract for all mobile-money adapters
class ProviderAdapter {
  constructor(name) { this.name = name; }
  async send(phone, amountHTG, reference) { throw new Error('Not implemented'); }
  async status(providerRef) { throw new Error('Not implemented'); }
}
module.exports = ProviderAdapter;

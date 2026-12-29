const axios = require('axios');
const ProviderAdapter = require('./base');

class NatcashAdapter extends ProviderAdapter {
  constructor() {
    super('Natcash');
    this.base = process.env.NATCASH_API_BASE;
    this.key = process.env.NATCASH_API_KEY;
  }

  async send(phone, amountHTG, reference) {
    const { data } = await axios.post(
      `${this.base}/transfers`,
      { msisdn: phone, amount: amountHTG, reference, currency: 'HTG' },
      { headers: { 'X-API-Key': this.key } }
    );
    return {
      providerRef: data.id,
      status: data.status === 'COMPLETED' ? 'SUCCESS' : 'FAILED',
      raw: data
    };
  }

  async status(providerRef) {
    const { data } = await axios.get(
      `${this.base}/transfers/${providerRef}`,
      { headers: { 'X-API-Key': this.key } }
    );
    return { status: data.status === 'COMPLETED' ? 'SUCCESS' : 'FAILED', raw: data };
  }
}
module.exports = NatcashAdapter;

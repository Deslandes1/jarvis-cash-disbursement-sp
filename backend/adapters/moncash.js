const axios = require('axios');
const ProviderAdapter = require('./base');

class MonCashAdapter extends ProviderAdapter {
  constructor() {
    super('MonCash');
    this.base = process.env.MONCASH_API_BASE;
    this.clientId = process.env.MONCASH_CLIENT_ID;
    this.clientSecret = process.env.MONCASH_CLIENT_SECRET;
  }

  async getToken() {
    const { data } = await axios.post(`${this.base}/oauth/token`, {
      grant_type: 'client_credentials',
      client_id: this.clientId,
      client_secret: this.clientSecret
    });
    return data.access_token;
  }

  async send(phone, amountHTG, reference) {
    const token = await this.getToken();
    const { data } = await axios.post(
      `${this.base}/rest/payment/transfer`,
      { receiver: phone, amount: amountHTG, reference },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return {
      providerRef: data.transaction_id || data.reference,
      status: data.status === 'successful' ? 'SUCCESS' : 'FAILED',
      raw: data
    };
  }

  async status(providerRef) {
    const token = await this.getToken();
    const { data } = await axios.get(
      `${this.base}/rest/payment/transaction/${providerRef}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return { status: data.status === 'successful' ? 'SUCCESS' : 'FAILED', raw: data };
  }
}
module.exports = MonCashAdapter;

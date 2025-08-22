'use strict';
const EventFetcher = require('./lib/core/event-fetcher');
const BlockPolling = require('./lib/core/block-polling');
const EventListener = require('./lib/core/event-listener');

class EthereumEvents extends EventListener {
  constructor(provider, contracts, options) {
    const eventFetcher = new EventFetcher(provider, contracts, options);
    const polling = new BlockPolling(provider, eventFetcher, options);

    super(polling);
  }
}

module.exports = EthereumEvents;

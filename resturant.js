
const events = require('events');
const order = new events.EventEmitter();

order.on('ridey', function(ordernumber){
    console.log(`order [ ${ordernumber} ] is riedy ! please take it`);

});

order.emit('ridey',10);
order.emit('ridey',20);
order.emit('ridey',40);
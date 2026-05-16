const events = require('events');

myemitter = new events.EventEmitter();

myemitter.on('login', function(user){
    console.log(`node event: ${user} has just logged into the server`);

});

myemitter.emit('login', 'user_1');
myemitter.emit('login', 'user_2');

const events = require('events');
const logEmit = new events.EventEmitter();

logEmit.on('save', function(){
    console.log("saving to database");
});
logEmit.on('save', function(){
    console.log("Updating UI Status");
});

logEmit.emit('save');


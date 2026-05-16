const events = require('events');

const doorEmit = new events.EventEmitter();

doorEmit.on('access', function (array){
    console.log('[' + array.time + ']: access granted to user: '
         + array.name + ', count of attemp: ' + array.attemp);
       
});

var counter = 0;
var totalenter = 0;
var attemp = 1;

const stopper = setInterval(function () {
    var personname = "";
    if (counter === 0){
        personname = "JOnnel";
        counter = 1;
    }
    else if (counter === 1){
        personname = "Edano";
        counter = 2;
    }
    else{
        personname = "Dadap";
        counter = 0;
    }
    doorEmit.emit('access', {
        name: personname,
        time: '10:11 AM',
        attemp: attemp
    });
    attemp++;
    totalenter++;

    if (totalenter >= 10){
        console.log('system reached maxium logs. stopping monitor.....');
        clearInterval(stopper);
    }
}, 1000);
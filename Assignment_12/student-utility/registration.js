const EventEmitter = require("events");
const registration = new EventEmitter();
registration.on("studentRegistered",(id,name)=>{
   console.log(`Student ${name} (ID: ${id}) registered successfully!`);
   setTimeout(()=>{
      console.log(`Reminder: Welcome ${name}! Your registration is complete.`);
   },3000);
});

function registerStudent(id, name) {
    registration.emit("studentRegistered", id, name);
}

registerStudent(101, "Yashika");
registerStudent(102, "Ayesha");
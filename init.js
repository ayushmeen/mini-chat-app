const mongoose = require('mongoose');
const Chat = require('./models/chat.js')


let allChat = [{
    from: "neha",
    to: "satyam",
    msg: "Hello",
    created_at: new Date()
}, {
    from: "ayush",
    to: "priya",
    msg: "Hello priya",
    created_at: new Date()
}, {
    from: "ankit",
    to: "priyanka",
    msg: "Hello priyanka",
    created_at: new Date()
}, {
    from: "ris",
    to: "arti",
    msg: "Hello arti",
    created_at: new Date()
}]

Chat.insertMany(allChat).then((res) => {
    console.log('Chats inserted:', res);
}).catch((err) => {
    console.error('Error inserting chats:', err);
});

main()
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/fakeWhatsApp');

}
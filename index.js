const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const Chat = require('./models/chat.js')
const methodOverride = require('method-override');

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));


app.get('/', (req, res) => {
    res.send("root is working");
})
app.get('/chats/new', (req, res) => {
    res.render('newChat')
})
app.post('/chats', async (req, res) => {
    const { from, msg, to } = req.body;
    const chat = new Chat({ from, msg, to, created_at: new Date() });
    await chat.save();
    res.redirect('/chats');
})

app.get('/chats/:id/edit', async (req, res) => {
    const chat = await Chat.findById(req.params.id);
    res.render('edit', { chat })
})
app.put('/chats/:id', async (req, res) => {
    const { msg } = req.body;
    const { id } = req.params;
    await Chat.findByIdAndUpdate(id, { msg });
    res.redirect('/chats');
})

app.delete('/chats/:id', async (req, res) => {
    let { id } = req.params;
    await Chat.findByIdAndDelete(id);
    res.redirect('/chats');
})

app.get('/chats', async (req, res) => {
    let chats = await Chat.find();
    console.log(chats);
    res.render('index', { chats });
})

app.listen(8080, () => {
    console.log('Server is running on port 8080');
})

main()
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/WhatsApp');

}
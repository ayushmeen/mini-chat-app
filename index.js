const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const Chat = require('./models/chat.js')
const methodOverride = require('method-override');
const expressError = require('./expresserror.js');

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.get("/chats/:id", async (req, res, next) => {
    const chat = await Chat.findById(req.params.id);
    if (!chat) return next(new expressError(404, "Chat not found"));
    res.render('edit.ejs', { chat });
})

app.get('/', (req, res) => {
    res.send("root is working");
})
app.get('/chats/new', (req, res) => {
    throw new expressError(404, "Chat not found");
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

app.use((err, req, res, next) => {
    const { statusCode = 401, message = "Something went wrong" } = err;
    res.status(statusCode).send(message);
})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})

main()
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/fakeWhatsApp');

}
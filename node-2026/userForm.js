function userForm(req, resp){
    resp.writeHead(200, {"Content-Type":"text/html"});
    resp.end(`
        <form action="/submit" method="post">
            <input type="text" name="name" placeholder="name">
            <input type="email" name="email" placeholder="email"/>
            <button>Submit</button>
        </form>
        `);
}
module.exports = userForm;
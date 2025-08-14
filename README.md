# Reflection Questions
### 1. What is the difference between res.send() and res.sendFile()? When would you use one over the other?
```res.send()``` sends text/JSON you build in code, while ```res.sendFile```() streams an actual file from disk using an absolute path. Use ```res.send()``` for small dynamic responses and ```res.sendFile```() to return HTML or other static assets.<br>
### 2.Why use the path module?<br>
```res.sendFile()``` needs an absolute path, and ```path.join(__dirname, ...)``` creates a reliable, cross-platform path regardless of where node is run. Using a plain relative path like ```'public/index.html'``` can fail if the working directory changes.<br>

### 3. How to add a third page (e.g., ```/menu```)?
Create ```public/menu.html```, then add a route like ```app.get('/menu'```, ```(req,res)=>res.sendFile(path.join(__dirname,'public','menu.html')))```;. Start the server and visit ```/menu```.
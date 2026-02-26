import http from 'http'
import {v4} from 'uuid'

const port = 3000
const tasks = []
/*
    {
        id: "uuid",
        title: "Título da tarefa",
        description: "Descrição da tarefa",
        completed: true/false,
        priority: "low/medium/high",
        createdAt: "Data e horário de criação",
        updatedAt: "Data e horário do momento da alteração"
    }
*/

const server = http.createServer((request, response) => {
    const {method, url} = request
    let body = ''

    request.on('data', chunk => {
        body += chunk.toString()
    })

    request.on('end', () => {
        const id = url.split('/')[2]

        // Bloco responsável pelo GET de acesso do servidor.
        if(url === '/tasks' && method === 'GET') {
            response.writeHead(200, {'Content-Type': 'application/json'})
            response.end(JSON.stringify(tasks))
        } 
        
        // Bloco responsável pelo POST, criação de algo para implementar no servidor.
        else if(url === '/tasks' && method === 'POST') {
            const currentDate = new Date().toISOString()
            const { title, description, priority } = JSON.parse(body)
            const newTask = { id: v4(), title, description, completed: false, priority, createdAt: currentDate, updatedAt: currentDate }
            tasks.push(newTask)
            response.writeHead(201, {'Content-Type': 'application/json'})
            response.end(JSON.stringify(newTask))
        } 
        
        // Bloco responsável pelo PUT, manipulação de um determinado objeto dentro do servidor.
        else if(url.startsWith('/tasks/') && method === 'PUT') {
            const currentDate = new Date().toISOString()
            const { title, description, completed } = JSON.parse(body)
            const tasksToUpdate = tasks.find(tasksList => tasksList.id === id)
            if(tasksToUpdate) {
                if (title !== undefined && title.trim() !== "") tasksToUpdate.title = title
                if (description !== undefined && description.trim() !== "") tasksToUpdate.description = description
                if (typeof completed === "boolean") tasksToUpdate.completed = completed
                tasksToUpdate.updatedAt = currentDate
                response.writeHead(200, {'Content-Type': 'application/json'})
                response.end(JSON.stringify(tasksToUpdate))
            } else {
                response.writeHead(404, {'Content-Type': 'application/json'})
                response.end(JSON.stringify({ message: 'Task not found' }))
            }
        }
        
        // Bloco responsável pelo DELETE, apagar um determinado objeto do servidor.
        else if(url.startsWith('/tasks/') && method === 'DELETE') {
            const index = tasks.findIndex(tasksList => tasksList.id === id)
            if(index !== -1) {
                tasks.splice(index, 1)
                response.writeHead(204)
                response.end()
            } else {
                response.writeHead(404, {'Content-Type': 'application/json'})
                response.end(JSON.stringify({ message: 'Task not found' }))
            }
        } 
        
        else {
            response.writeHead(404, {'Content-Type': 'application/json'})
            response.end(JSON.stringify({ message: 'Route not found' }))
        }
    })
})

server.listen(port, () => {
    console.log(`Server running on port ${port}`)
})
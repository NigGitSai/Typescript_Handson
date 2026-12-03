export {}
type User = { id: number; name: string };
const users: User[] = [
    {id: 1, name: 'John'},
    {id: 2, name: 'Janet'}
]
const updatedusers = users.map(user => user.id === 2 ? {...user,name: 'Jane'}: user)
console.log(updatedusers)
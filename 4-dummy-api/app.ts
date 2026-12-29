enum Api  {
    Url = 'https://dummyjson.com/users'
}

interface IUser {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    age: number;
}

interface IUsersResponse {
    users: IUser[];
    total: number;
    skip: number;
    limit: number;
}

async function getUsers(): Promise<void> {
   try {
    const res = await fetch(Api.Url);
    if(!res.ok){
        throw new Error(`Ошибка HTPP: ${res.status}`)
    }

    const data: IUsersResponse = await res.json();
    data.users.forEach (user => {
        console.log(user.firstName, user.lastName, user.age);
    })
   } catch (e){
    if(e instanceof Error){
        console.log(`Ошибка: ${e.message}`);
    } else {
        console.log('Неизвестная ошибка', e);
    }
   }
}

getUsers();
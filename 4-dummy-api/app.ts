enum Api  {
    Url = 'https://dummyjson.com/users'
}

async function getUsers () {
   try {
    const res = await fetch(Api.Url);
    if(!res.ok){
        throw new Error(`Ошибка HTPP: ${res.status}`)
    }

    const data = res.json();
   } catch (e){
    if(e instanceof Error){
        console.log(`Ошибка: ${e.message}`);
    }
   }
}

getUsers();
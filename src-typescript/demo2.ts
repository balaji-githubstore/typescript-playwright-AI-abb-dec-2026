const validLoginData=[
    {username:"admin",password:"pass",languageLabel:"English (Indian)", expectedValue:"Calendar"},
    {username:"accountant",password:"accountant",languageLabel:"English (Indian)", expectedValue:"Calendar"}
]


// console.log(validLoginData[0])

// console.log(validLoginData[0].username)
// console.log(validLoginData[0].password)
// console.log(validLoginData[0].languageLabel)
// console.log(validLoginData[0].expectedValue)

// for(let data of validLoginData)
// {
//     console.log(data.username)
//     console.log(data.password)
//     console.log(data.languageLabel)
//     console.log(data.expectedValue)
// }

for(let {username,password,languageLabel,expectedValue} of validLoginData)
{
    console.log(username)
    console.log(password)
    console.log(languageLabel)
    console.log(expectedValue)

    console.log("verify valid login " + username)
    console.log(`verify valid login ${username} ${password}`)
}
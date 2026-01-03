import { createClient } from "redis";

async function main() {
    const client = await createClient({
        url: "redis://localhost:6379"
    }).on("error", (err) => console.log("Redis client err:", err)).connect()

    const res = await client.xAdd('website:uptime', '*', {
        url: 'https://lucidly-one.vercel.app/',
        id: '1'
    })

    console.log(res)
}

setInterval(() => {
    main()
}, 3 * 60 * 1000);
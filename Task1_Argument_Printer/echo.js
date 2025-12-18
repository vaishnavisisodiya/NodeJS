const args= process.argv.slice(2);
if(!args.length)
{
    console.log("argument is missing");
}
else
{
    for(const arg of args)
    {
        console.log(`Argument: ${arg}`);
    }
}



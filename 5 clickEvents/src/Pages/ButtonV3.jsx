

export default function ButtonV3({ styl }) {
    // button v3  conditional rendring on click event 
    let count = 0;
    const click3 = name => {
        count++
        count <= 3 ? console.log(`${name} you clicked me ${count} times`) :
            console.log(`${name} stop clicking me`)

    }
    return (
        <>
            {/* button v3 if you have a more then one line of code or task  */}
            <button className={styl} onClick={() => click3('bro')} >
                Click Me v3
            </button>
        </>
    )
}

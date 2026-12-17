

export default function ButtonV4({ styl }) {
    //button v4 (event) parameter denote as (e)
    const click4 = (event) => {
        console.log(event)
        // with the help of (event) we can access all values of button
        event.target.textContent = event.target.tagName
    }
    const click4v2 = (event) => {
        console.log(event)
        // with onDoubleClick event change
        event.target.textContent = 'OUCH!🤕'
    }
    return (
        <>
            {/* button v4 an (event) denote as (e) parameter in
                 this function we must pass (e) as an parameters and (e) as an argument */}
            <button className={styl} onClick={(e) => click4(e)} onDoubleClick={(e) => click4v2(e)}>
                click Me v4
            </button>
        </>
    )
}

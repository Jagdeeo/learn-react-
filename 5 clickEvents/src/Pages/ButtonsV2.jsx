

export default function ButtonsV2({ styl }) {
    const click2 = name => console.log(`stop clicking me ${name}`);
    return (
        <>
            {/* button v2 here you give an parameter in button */}
            <button className={styl} onClick={() => click2('bro')} >
                Click Me v2
            </button>

        </>
    )
}


export default function ButtonV1({styl}) {
     const click1 = () => console.log(`clicked....`);
  return (
   
   <>
                   {/* button v1 on click its run the function */}
                <button onClick={click1} className={styl}>
                    Click Me v1
                </button>
   </>
  )
}

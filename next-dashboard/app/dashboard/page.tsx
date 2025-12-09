"use client"

export default function dashboard() {
    return(
        <div >
            <header className="w-full p-10 bg-gray-200 mb-8">
                <h1>TEST PAGE</h1>
            </header>
            <h2>Welcome to the Dashboard</h2>
            <main className="grid grid-cols-3 gap-2 m-10"> 
                 
                <div className="border-blue-500 border-4 w-250 h-100 flex items-center justify-center"> 
                    <h3 >Section 1</h3>
                </div>
                <div className="border-blue-500 border-4 w-250 h-100 flex items-center justify-center">
                    <h3>Section 2</h3>
                </div>
                <div className="border-blue-500 border-4 w-250 h-100 flex items-center justify-center">
                    <h3>Section 3</h3>   
                </div> 
               
            </main>
        </div>
    )
}














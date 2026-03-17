import { LayoutList, NotebookPen } from "lucide-react";
import { useState } from "react";

const Note = () => {
    const [Heading, setHeading] = useState("");
    const [Notes, setNotes] = useState("");
    const [Tasks, setTasks] = useState([]);

    function SubmitForm() {
        if (!Heading.trim() && !Notes.trim()) return;
        
        const newTask = {
             Title: Heading,
             Task: Notes,
             date: new Date().toLocaleDateString()
        };

        setTasks(prev => [...prev, newTask]);
      
        setHeading("");
        setNotes("");
    }

    return (
        <section className="flex items-center justify-center w-full min-h-screen">
            {/* form for add tasks*/}
            <div className="w-1/2 min-h-screen flex flex-col items-center justify-center">
                <form onSubmit={(e) => {
                    e.preventDefault();
                    SubmitForm();
                }} className="w-full max-w-sm">
                    <div className="flex items-center gap-3 my-6 text-green-900">
                        <NotebookPen strokeWidth={3} className="w-20 h-20" />
                        <h1 className="text-4xl font-bold text-green-950">Add Your Task</h1>
                    </div>
                    <input 
                        type="text" 
                        className="w-full bg-[#bbf7d0] placeholder-green-700/60 rounded-md px-4 py-3 my-2 font-semibold outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="Enter your task" 
                        value={Heading}
                        onChange={(e) => setHeading(e.target.value)}
                    />
                    <textarea 
                        rows={6} 
                        className="w-full bg-[#bbf7d0] placeholder-green-700/60 rounded-md px-4 py-3 my-2 outline-none focus:ring-2 focus:ring-green-500 resize-none font-semibold"
                        placeholder="Enter your description"
                        value={Notes}
                        onChange={(e) => setNotes(e.target.value)}
                    ></textarea>

                    <input 
                        type="submit" 
                        value="New Task" 
                        className="w-full text-center px-4 py-3 mt-4 rounded-md bg-green-900 text-green-100 cursor-pointer active:scale-[0.98] transition-all font-bold text-lg"
                    />
                </form>
            </div>

            {/* create a div that show ours notes */}
            <div className="w-1/2 min-h-screen border-l-2 border-black border-dashed py-8 px-4 flex flex-col items-center">
                <div className="flex justify-center items-center gap-3 mb-10 text-[#582f0e]">
                    <LayoutList strokeWidth={3} className="w-10 h-10" />
                    <h1 className="text-4xl font-bold">Your Task</h1>
                </div>
                
                <div className="flex flex-wrap justify-center items-start gap-6 w-full max-h-[80vh] overflow-y-auto p-4">
                    {Tasks.length === 0 ? (
                        <div className="border-2 border-[#582f0e] flex items-center justify-center p-2 rounded-[2.5rem] w-full h-72 max-w-72">
                            <div className="w-full h-full bg-[#582f0e] rounded-3xl text-white p-4 flex flex-col">
                                <h1 className="text-4xl font-bold">1</h1>
                                <h2 className="text-2xl text-center font-bold my-1">Task 1</h2>
                                <p className="text-lg my-1 flex-grow overflow-hidden opacity-90 leading-snug">Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore, commodi?</p>
                                <p className="text-md text-[#faf3ee]/50 text-right mt-auto">{new Date().toLocaleDateString()}</p>
                            </div>
                        </div>
                    ) : (
                        Tasks.map((t, index) => (
                            <div key={index} className="border-2 border-[#582f0e] flex items-center justify-center p-2 rounded-[2.5rem] w-full h-72 max-w-72 transition-transform hover:-translate-y-1">
                                <div className="w-full h-full bg-[#582f0e] rounded-3xl text-white p-4 flex flex-col">
                                    <h1 className="text-4xl font-bold">{index + 1}</h1>
                                    <h2 className="text-2xl text-center font-bold my-1">{t.Title || `Task ${index + 1}`}</h2>
                                    <p className="text-lg my-1 flex-grow overflow-auto opacity-90 leading-snug break-words">{t.Task}</p>
                                    <p className="text-md text-[#faf3ee]/50 text-right mt-auto">{t.date}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
};

export default Note;
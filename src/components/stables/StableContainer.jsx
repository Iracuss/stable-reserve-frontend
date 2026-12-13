export default function StableContainer() {
    return (
        <div className="border flex w-full h-full">
            <div className="border flex-1 flex-col h-1/2">

                {/* Should be the actual card */}
                <div className="border w-1/4 h-full px-12 py-8">
                    {/* this is the name and user auth level */}
                    <div className="flex-row flex">
                        <p className="font-extrabold text-2xl w-1/2 justify-start">test stable</p>

                        <div className="font-bold text-xl w-1/2 text-end">
                            <span className="border rounded-md py-1 px-2 bg-black text-white">Owner</span>
                        </div>

                    </div>

                    <p className="py-4 text-gray-800">Managed by: blah</p>
                </div>
            </div>
        </div>
    );
}
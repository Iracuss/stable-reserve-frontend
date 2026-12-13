export default function LandingPage() {
    return (
        <div className="flex flex-col flex-1 w-full h-full">
            <div className="flex flex-col gap-24 text-center">
                
                {/* Hero Section */}
                <div className="space-y-4 pt-18">
                    <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 text-center">
                        Manage Your Stable <br className="hidden sm:block" />
                        Without the Stress
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto pt-4">
                        The platform for equestrian professionals. 
                        Track horse health dates, coordinate your staff so you can spend less time at the desk and more time in the barn.
                    </p>
                </div>

                {/* Feature Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left px-8">
                    
                    {/* Feature 1 */}
                    <div className="bg-white p-8 border hover:shadow-md rounded-md">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Automated Health Alerts</h3>
                        <p className="text-gray-500">
                            Never miss an appointment. Set custom schedules and get automated email notifications when your horses are overdue for Coggins tests or Farrier visits.
                        </p>
                    </div>

                    {/* Feature 2 */}
                    <div className="bg-white p-8 border hover:shadow-md rounded-md">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Team Management</h3>
                        <p className="text-gray-500">
                            Keep your whole team on the same page. Easily invite staff, assign manager roles, and oversee all your stable members from a single dashboard.
                        </p>
                    </div>

                    {/* Feature 3 */}
                    <div className="bg-white p-8 border hover:shadow-md rounded-md">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Centralized Dashboard</h3>
                        <p className="text-gray-500">
                            Whether you manage one private barn or multiple commercial facilities, organize everything in one clean, easy-to-use interface.
                        </p>
                    </div>
                </div>

                {/* Contact Section */}
                <div className=" pb-4">
                    <p className="text-gray-500 text-sm sm:text-base">
                        Have questions or need support? Contact us at{' '}
                        <a 
                            href="mailto:christiancuevas@me.com" 
                            className="text-blue-600 font-semibold hover:underline"
                        >
                            christiancuevas@me.com
                        </a>
                    </p>
                </div>

            </div>
        </div>
    );
}
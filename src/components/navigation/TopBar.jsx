import AccountButton from "./AccountButton";
import StableButton from "./StableButton";
import { useAuth } from "../auth/UseAuth";
import InviteButton from "./InviteButton";
import MainPageButton from "./MainPageButton";

export default function TopBar() {
    const {user} = useAuth();

    return (
        <div className="flex flex-col relative z-10 rounded-b-xl">
            <div className="flex justify-between items-center bg-gray-100 py-4 px-6">
                <div className="flex flex-row justify-center items-center gap-10">

                    <MainPageButton />

                </div>

                <div className="flex flex-row justify-center items-center gap-10">
                    {!user 
                        ? <></>
                        : (
                            <>
                                <StableButton />
                                <InviteButton />
                            </>
                        )
                    }
                    
                    <AccountButton />
                </div>

            </div>
        </div>
    );
}
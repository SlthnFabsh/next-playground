import Link from "next/link"

export default function Home() {
    return (
       
       <div>
        <br/>
        <Link className="border p-4 rounded m-4" href="/profile"> Pindah ke halaman Profile</Link>
        </div>
    
    );
}
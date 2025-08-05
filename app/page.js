import Image from "next/image";

export default function Home() {
  return (
   
        <div className="p-4 justify-center flex">
      <table className="table-auto w-full border border-gray-300 shadow-md rounded-md overflow-hidden">
        <thead className="bg-gray-100 text-gray-800">
          <tr>
            <th className="px-4 py-2 border border-gray-300 text-left">Nama</th>
            <th className="px-4 py-2 border border-gray-300 text-left">umur</th>
            <th className="px-4 py-2 border border-gray-300 text-left">khodam</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-gray-100 hover:text-gray-900">
            <td className="px-4 py-2 border border-gray-300">Alfian</td>
            <td className="px-4 py-2 border border-gray-300">50 Tahun</td>
            <td className="px-4 py-2 border border-gray-300">Ketoprak</td>
          </tr>
          <tr className="hover:bg-gray-100 hover:text-gray-900">
            <td className="px-4 py-2 border border-gray-300">Zidan</td>
            <td className="px-4 py-2 border border-gray-300">100 Tahun</td>
            <td className="px-4 py-2 border border-gray-300">Magic Water</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

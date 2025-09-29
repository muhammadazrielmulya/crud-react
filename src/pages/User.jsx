import React, { useEffect, useState } from "react";

export default function User () {
    const [user, setUser] = useState ([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [street, setStreet] = useState("");
    const [suite, setSuite] = useState("");
    const [city, setCity] = useState("");
    const [zipcode, setZipcode] = useState("");
    const [phone, setPhone] = useState("");
    const [website, setWebsite] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [ catchPhrase, setCatchPhrase] = useState("");
    const [bs, setBs] = useState("");
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteId, setDeleteId] = useState("null");
    const [loadingUser, setLoadingUser] = useState(false);
    const [loadingDeleteUser, setLoadingDeleteUser] = useState(false);
    



    useEffect (() => {
        fetch("https://jsonplaceholder.typicode.com/users?_limit=2")
        .then((res) => res.json())
        .then((data) => setUser(data));
    },[]);

    const openModal = (us = null) => {
      setEditingUser(us);
      setName(us?.name || "");
      setUsername(us?.username || "");
      setEmail(us?.email || "");
      setStreet(us?.address?.street || "");
      setSuite(us?.address?.suite || "");
      setCity(us?.address?.city || "")
      setZipcode(us?.address?.zipcode || "");
      setPhone(us?.phone || "");
      setWebsite(us?.website || "");
      setCompanyName(us?.company?.name || "");
      setCatchPhrase(us?.company?.catchPhrase || "");
      setBs(us?.company?.bs || "");
      setModalOpen(true);
        
    };

    const closeModal = () => {
      setEditingUser(null);
      setName( "");
      setUsername ( "");
      setEmail( "");
      setStreet(""); 
      setSuite(""); 
      setCity(""); 
      setZipcode("");
      setPhone( "");
      setWebsite( "");
      setCompanyName( "");
      setCatchPhrase(""); 
      setBs("");
    setModalOpen(false);
    
    
    }


    const handleSave = (e) => {
    e.preventDefault();

    setLoadingUser(true);
    closeModal();

    setTimeout(() => {
      if (editingUser) {
        setUser((prev) =>
          prev.map((p) => (p.id === editingUser.id ? { ...p, name, username, email,  address: { street, suite, city, zipcode,  }, phone, website, company: { name: companyName, catchPhrase, bs }, } : p))
        );
      } else {
        setUser((prev) => [
          ...prev,
          { id: prev.length + 1, name, username,  email,  address: { street, suite, city, zipcode, }, phone, website, company: { name: companyName, catchPhrase, bs }, },
        ]);
      }
     
     setLoadingUser(false);
    }, 1500);
    
  };

  const handleDelete = () => {
    setLoadingDeleteUser(true);
     setDeleteModalOpen(false); 

    setTimeout(() =>{
       setUser((prev) => prev.filter((p) => p.id !== deleteId));
       setDeleteId(null);
       setLoadingDeleteUser(false); 

      }, 1500);
  };


return (

     <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">list Users</h1>
        <button
          onClick={() => openModal()}
          className="px-3 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
        >
          Tambah
        </button>
      </div>

      <div className="ml-64 overflow-x-auto bg-white rounded-lg shadow-md p-4">
        <table className="w-full text-left border-separate border-spacing-y-3 ">
          <thead>
            <tr className="bg-gray text-medium divide-x ">
              <td className="px-4">ID</td>
              <td className="px-4 text-center">Name</td>
              <td className="px-4 text-center">Username</td>
              <td className="px-4 text-center">Email</td>
              <td className="px-24 text-center">Address</td>
              <td className="px-24 text-center">Phone</td>
              <td className="px-4 text-center">Website</td>
              <td className="px-24 text-center">Company</td>
              <td className="px-4 text-center">Action</td>
            </tr>
          </thead>
          <tbody>
             {user.map((us) => (
                    <tr key={us.id} className="divide-y">
                <td className="px-6 py-5">{us.id}</td>
                <td className="px-6 py-5">{us.name}</td>
                <td className="px-6 py-5">{us.username}</td>
                <td className="px-6 py-5">{us.email}</td>
                <td className="px-6 py-5">
                  {`${us.address?.street}, ${us.address?.suite}, ${us.address?.city}, ${us.address?.zipcode}`}
               </td>
                <td className="px-6 py-5">{us.phone}</td>
                <td className="px-6 py-5">{us.website}</td>
                <td className="px-6 py-5"> {`${us.company?.name}, ${us.company?.catchPhrase}, ${us.company?.bs}`}</td>
                <td>
                    <div className="flex gap-4">
                    <button
                      onClick={() => openModal(us)}
                      className="px-6 py-1 rounded-lg bg-blue-400 text-white hover:bg-blue-500"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        setDeleteId(us.id);
                        setDeleteModalOpen(true);
                      }}
                      className="px-3 py-1 rounded-lg bg-red-400 text-white hover:bg-red-500"
                    >
                      Hapus
                    </button>
                  </div>

                  </td>

               </tr>

             ))}
            

          </tbody>
          </table>
        </div>

        {deleteModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
            <h2 className="text-lg font-semibold mb-4">Konfirmasi Hapus</h2>
            <p className="mb-6">Apakah kamu yakin ingin menghapus data ini?</p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Batal
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

       {loadingUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
          <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center">
            <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-3 text-gray-700">Menyimpan data...</p>
          </div>
        </div>

       
       )}


        {loadingDeleteUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
          <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center">
            <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-3 text-gray-700">Menghapus data...</p>
          </div>
        </div>

       
       )}


        {modalOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="flex flex-col bg-white rounded-2xl p-6 w-full max-w-md mx-2 max-h-[60vh]">
                <h2 className ="text-xl font-bold mb-4 text-gray-600 ">{editingUser ? "Edit" : "Tambah"}</h2>
               <div className=" overflow-y-auto pr-2 flex-1">
                <form onSubmit={handleSave} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium">Name</label>
                    <input
                     type="text"
                     className="border w-full p-2 rounded-lg"
                     value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                     
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium">Username</label>
                    <input
                    type="text"
                    className="border w-full p-2 rounded-lg"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                

                    />
                  </div>
                   <div>
                    <label className="block text-sm font-medium">Email</label>
                    <input
                    type="email"
                    className="border w-full p-2 rounded-lg"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required

                    />
                  </div>
                  
                  <label className="block text-sm font-medium">Address</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                    type="text"
                    placeholder="Street"
                    className="border p-2 rounded-lg"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    required

                    />
                    <input
                    type="text"
                    placeholder="Suite"
                    className="border p-2 rounded-lg"
                    value={suite}
                    onChange={(e) => setSuite(e.target.value)}
                    required

                    />
                    <input
                    type="text"
                    placeholder="City"
                    className="border p-2 rounded-lg"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required

                    />
                    <input
                    type="text"
                    placeholder="Zip Code"
                    className="border p-2 rounded-lg"
                    value={zipcode}
                    onChange={(e) => setZipcode(e.target.value)}
                    required

                    />
                  </div>

                    <div>
                    <label className="block text-sm font-medium">Phone</label>
                    <input
                    type="tel"
                    className="border w-full p-2 rounded-lg"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required

                    />
                  </div>
                    <div>
                    <label className="block text-sm font-medium">Website</label>
                    <input
                    type="text"
                    className="border w-full p-2 rounded-lg"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    required
                    minLength={5}
                    maxLength={50}

                    />
                  </div>

                   <label className="block text-sm font-medium">Company</label>
                    <div className="grid grid-cols-2 gap-2">
                    <input
                    type="text"
                    placeholder="Company Name"
                    className="border p-2 rounded-lg"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    required

                    />
                    <input
                    type="text"
                    placeholder="catchPhrase"
                    className="border p-2 rounded-lg"
                    value={catchPhrase}
                    onChange={(e) => setCatchPhrase(e.target.value)}
                    required

                    />
                    <input
                    type="text"
                    placeholder="bs"
                    className="border p-2 rounded-lg"
                    value={bs}
                    onChange={(e) => setBs(e.target.value)}
                    required

                    />
                  </div>
                  
                  

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-3 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  Simpan
                </button>
              </div>
                </form>

              </div>
          </div>
          </div>

        )}


    </div>
);
}

 
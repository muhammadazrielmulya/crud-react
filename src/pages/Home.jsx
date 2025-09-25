import React, { useEffect, useState } from "react";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_start=0&_limit=0")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  const openModal = (post = null) => {
    setEditingPost(post);
    setTitle(post?.title || "");
    setBody(post?.body || "");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingPost(null);
    setTitle("");
    setBody("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    setLoading(true);   
    closeModal();       

    setTimeout(() => {
      if (editingPost) {
        setPosts((prev) =>
          prev.map((p) => (p.id === editingPost.id ? { ...p, title, body } : p))
        );
      } else {
        setPosts((prev) => [
          ...prev,
          { id: prev.length + 1, title, body },
        ]);
      }

      setLoading(false); 
    }, 1500); 
  };

  const handleDelete = () => {
    setLoadingDelete(true); 
    setDeleteModalOpen(false); 

    setTimeout(() => {
      setPosts((prev) => prev.filter((p) => p.id !== deleteId));
      setDeleteId(null);
      setLoadingDelete(false); 
    }, 1500);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Daftar Posts</h1>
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
              <td className="px-4 text-center">Title</td>
              <td className="px-4 text-center">Body</td>
              <td className="px-4">Actions</td>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {posts.map((post) => (
              <tr key={post.id} className="divide-y">
                <td className="px-4 py-3">{post.id}</td>
                <td className="px-4 py-3">{post.title}</td>
                <td className="px-4 py-3">{post.body}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-4">
                    <button
                      onClick={() => openModal(post)}
                      className="px-6 py-1 rounded-lg bg-blue-400 text-white hover:bg-blue-500"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        setDeleteId(post.id);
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

      
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-2">
            <h2 className="text-xl font-bold mb-4">
              {editingPost ? "Edit Data" : "Tambah Data"}
            </h2>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Title</label>
                <input
                  type="text"
                  className="border w-full p-2 rounded-lg"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  minLength={5}
                  maxLength={50}
                />
                 
                  {title.length >= 50 && (
                  <p className="text-red-500 text-sm mt-1">Maksimal 50 karakter</p>
                 )}
                 
              </div>

              <div>
                <label className="block text-sm font-medium">Body</label>
                <textarea
                  className="border w-full p-2 rounded-lg"
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  required
                  minLength={5}
                  maxLength={100}
                />
               
                  {body.length >= 100 && (
                    <p className="text-red-500 text-sm mt-1">Maksimal 100 karakter</p>
                  )}
              </div>

              <div className="flex justify-end gap-2">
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
      )}

     
      {loading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
          <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center">
            <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-3 text-gray-700">Menyimpan data...</p>
          </div>
        </div>
      )}
      {loadingDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
          <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center">
            <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-3 text-gray-700">Menghapus data...</p>
          </div>
        </div>
      )}
    </div>
    
  );
}

"use client";
import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";

export default async function Admin() {
  await connectDB();
  const messages = await Contact.find().sort({ createdAt: -1 });

  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Contact Messages</h2>

      <div className="space-y-4">
        {messages.map((m) => (
          <div key={m._id} className="border p-4 rounded">
            <p><strong>Name:</strong> {m.name}</p>
            <p><strong>Email:</strong> {m.email}</p>
            <p>{m.message}</p>
            <small>{new Date(m.createdAt).toLocaleString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

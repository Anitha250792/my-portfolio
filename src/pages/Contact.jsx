import React, { useState } from 'react'


export default function Contact() {
const [form, setForm] = useState({ name: '', email: '', message: '' })
const [sent, setSent] = useState(false)


const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })


const handleSubmit = (e) => {
e.preventDefault()
if (!form.name || !form.email || !form.message) {
alert('Please fill all fields.')
return
}
// demo: show success (replace with actual API / form service in real site)
setSent(true)
setForm({ name: '', email: '', message: '' })
}


return (
<section className="container mx-auto px-4 py-16">
<h2 className="text-3xl font-bold mb-4">Contact</h2>
{sent && <div className="mb-4 p-3 rounded bg-green-50 border border-green-200 text-green-700">Thank you — your message was sent (demo).</div>}


<form onSubmit={handleSubmit} className="max-w-xl">
<label className="block mb-3">
<span className="text-sm font-medium">Name</span>
<input name="name" value={form.name} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-500" />
</label>


<label className="block mb-3">
<span className="text-sm font-medium">Email</span>
<input name="email" type="email" value={form.email} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-500" />
</label>


<label className="block mb-3">
<span className="text-sm font-medium">Message</span>
<textarea name="message" value={form.message} onChange={handleChange} rows="6" className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-500" />
</label>


<button type="submit" className="px-5 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Send Message</button>
</form>
</section>
)
}
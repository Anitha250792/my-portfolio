import React from 'react'


export default function About() {
return (
<section className="container mx-auto px-4 py-16">
<h2 className="text-3xl font-bold mb-4">About Me</h2>
<p className="text-gray-700 mb-6">I build accessible, responsive and fast front-end experiences using modern tools like React, Vite, and Tailwind CSS. I enjoy turning designs into clean code and collaborating with teams to ship high-quality products.</p>


<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div>
<h3 className="font-semibold mb-2">Skills</h3>
<ul className="list-disc list-inside text-gray-700">
<li>React / Hooks / Router</li>
<li>JavaScript (ES6+)</li>
<li>HTML & CSS / Tailwind</li>
<li>Responsive design & accessibility</li>
</ul>
</div>
<div>
<h3 className="font-semibold mb-2">Experience</h3>
<p className="text-gray-700">Worked on several client projects building UIs, components, and feature-rich single-page applications.</p>
</div>
</div>
</section>
)
}
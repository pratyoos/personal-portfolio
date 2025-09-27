"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Blog = {
  id: number;
  title: string;
  description: string;
  date: string;
  image: string;
  link: string;
};

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("/api/blogs");

        if (!res.ok) {
          throw new Error(`Failed to fetch blogs: ${res.status}`);
        }

        const data: Blog[] = await res.json();
        setBlogs(data);
      } catch (err: any) {
        setError(err.message || "Something went wrong while fetching blogs.");
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-12 text-center text-black">
        Latest Blogs
      </h1>

      {loading && <p className="text-center text-gray-500">Loading blogs...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {!loading && !error && (
        <>
          {blogs.length === 0 ? (
            <p className="text-center text-gray-500">No blogs available.</p>
          ) : (
            <div className="flex flex-col gap-8">
              {blogs.map((blog, index) => (
                <Card
                  key={blog.id}
                  className="flex flex-col md:flex-row overflow-hidden shadow-lg hover:shadow-xl transition-shadow transform hover:scale-105 duration-300 cursor-pointer"
                  onClick={() => window.open(blog.link, "_blank")}
                >
                  {/* Left image */}
                  <div className="relative w-full md:w-1/3 h-56 md:h-auto">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-contain bg-gray-100"
                      priority={index < 3}
                    />
                  </div>

                  {/* Right content */}
                  <CardContent className="flex flex-col justify-between p-6 w-full md:w-2/3">
                    <div>
                      <h2 className="text-2xl font-semibold mb-2 text-black">
                        {blog.title}
                      </h2>

                      {/* Render HTML description */}
                      <div
                        className="text-gray-700 mb-4 line-clamp-5"
                        dangerouslySetInnerHTML={{ __html: blog.description }}
                      />

                      <Badge variant="secondary">{blog.date}</Badge>
                    </div>

                    <div className="mt-4">
                      <Button
                        asChild
                        className="bg-black text-white hover:bg-gray-800 transition"
                      >
                        <a href={blog.link} target="_blank">
                          Read More
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
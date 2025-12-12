import { Twitter, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import React from "react";

const Footer = () => {
  return (
    <footer className='bg-gray-900 text-white py-12'>
      <div className='max-w-7xl mx-auto px-6'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12'>
          {/* Company Info */}
          <div>
            <h3 className='text-xl font-semibold mb-4'>Speedy Devs</h3>
            <p className='text-gray-400 mb-4'>
              Unlock your potential and accelerate your coding skills with our
              fast-paced, hands-on courses.
            </p>
            <Button className='bg-blue-600 text-white hover:bg-blue-700'>
              Contact Us
            </Button>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className='text-xl font-semibold mb-4'>Quick Links</h3>
            <ul>
              <li className='mb-2'>
                <a href='/about' className='text-gray-400 hover:text-white'>
                  About Us
                </a>
              </li>
              <li className='mb-2'>
                <a href='/courses' className='text-gray-400 hover:text-white'>
                  Courses
                </a>
              </li>

              <li className='mb-2'>
                <a href='/privacy' className='text-gray-400 hover:text-white'>
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media Links */}
          <div>
            <h3 className='text-xl font-semibold mb-4'>Follow Us</h3>
            <div className='flex space-x-6'>
              <a
                href='https://twitter.com'
                target='_blank'
                rel='noopener noreferrer'
              >
                <Twitter className='text-gray-400 hover:text-white text-2xl' />
              </a>
              <a
                href='https://linkedin.com'
                target='_blank'
                rel='noopener noreferrer'
              >
                <Linkedin className='text-gray-400 hover:text-white text-2xl' />
              </a>
              <a
                href='https://instagram.com'
                target='_blank'
                rel='noopener noreferrer'
              >
                <Instagram className='text-gray-400 hover:text-white text-2xl' />
              </a>
            </div>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h3 className='text-xl font-semibold mb-4'>
              Subscribe to Our Newsletter
            </h3>
            <p className='text-gray-400 mb-4'>
              Stay updated with the latest courses, tutorials, and blog posts.
            </p>
            <form className='flex'>
              <input
                type='email'
                placeholder='Enter your email'
                className='px-4 py-1 text-xs w-3/4 text-gray-900 rounded-l-lg mr-1'
              />
              <Button className='bg-blue-600 text-white hover:bg-blue-700 rounded-r-lg'>
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className='mt-12 border-t border-gray-700 pt-6 text-center'>
          <p className='text-gray-400 text-sm'>
            &copy; {new Date().getFullYear()} Aman Sharma | Speedy Devs. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

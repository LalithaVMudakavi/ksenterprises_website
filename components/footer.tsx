// import Link from 'next/link'
// import Image from "next/image";
// import { FaWhatsapp } from "react-icons/fa";

// import {
//   MapPin,
//   Phone,
//   Facebook,
//   Instagram,
//   Mail,
//   Youtube,
// } from "lucide-react";

// export function Footer() {
//   const currentYear = new Date().getFullYear()

//   return (
//    <footer
//   className="
//     mt-20
//     bg-[#173d31]
//     text-white
//     rounded-t-[10px]
//     overflow-hidden
//   "
// >
//       {/* Main footer content */}
//       <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//           {/* About */}
//           <div>
//            <div className="flex items-center gap-3 mb-5">

//   <Image
//     src="/images/logo.png"
//     alt="KS Enterprises"
//     width={70}
//     height={70}
//     className="w-16 h-16 object-contain"
//   />

//   <div>

//     <h3 className="text-2xl font-bold">
//       K S Enterprises
//     </h3>

//     <p className="text-sm text-green-100">
//       Organic & Natural Products
//     </p>

//   </div>

// </div>
//             <p className="leading-5 text-white/80 text-sm">
//   We provide premium wood-pressed oils, pure ghee,
//   honey, butter and healthy foods that are traditionally
//   prepared without chemicals or preservatives.
// </p>
//             <p className="leading-5 text-white/80 text-xs opacity-75 mt-2">Certified Organic • Ayurvedic Grade • Traditionally Made</p>
//           </div>

//           {/* Categories */}
//           <div className='ml-16'>
//             <h4 className="text-lg
// font-bold
// mb-4
// text-white">Categories</h4>
//             <ul className="space-y-2 text-sm">
//               <li>
//                 <Link href="/products?category=oils" className="text-white/80
// hover:text-white
// hover:translate-x-1
// inline-block
// transition-all
// duration-300">
//                   Wood-Pressed Oils
//                 </Link>
//               </li>
//               <li>
//                 <Link href="/products?category=ghee" className="text-white/80
// hover:text-white
// hover:translate-x-1
// inline-block
// transition-all
// duration-300">
//                   Ghee 
//                 </Link>
//               </li>
//                <li>
//                 <Link href="/products?category=butter" className="text-white/80
// hover:text-white
// hover:translate-x-1
// inline-block
// transition-all
// duration-300">
//                   Butter 
//                 </Link>
//               </li>
//               <li>
//                 <Link href="/products?category=honey" className="text-white/80
// hover:text-white
// hover:translate-x-1
// inline-block
// transition-all
// duration-300">
//                   Honey 
//                 </Link>
//               </li>
//               <li>
//                 <Link href="/products?category=healthy-foods" className="text-white/80
// hover:text-white
// hover:translate-x-1
// inline-block
// transition-all
// duration-300">
//                   Healthy Foods
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Information */}
//           <div>
//             <h4 className="text-lg
// font-bold
// mb-4
// text-white">Information</h4>
//             <ul className="space-y-2 text-sm">
//               <li>
//                 <Link href="/about" className="text-white/80
// hover:text-white
// hover:translate-x-1
// inline-block
// transition-all
// duration-300">
//                   About Us
//                 </Link>
//               </li>
//               <li>
//                 <Link href="/faq" className="text-white/80
// hover:text-white
// hover:translate-x-1
// inline-block
// transition-all
// duration-300">
//                   FAQ
//                 </Link>
//               </li>
//               <li>
//                 <Link href="/shipping" className="text-white/80
// hover:text-white
// hover:translate-x-1
// inline-block
// transition-all
// duration-300">
//                   Shipping & Returns
//                 </Link>
//               </li>
//               <li>
//                 <Link href="/privacy" className="text-white/80
// hover:text-white
// hover:translate-x-1
// inline-block
// transition-all
// duration-300">
//                   Privacy Policy
//                 </Link>
//               </li>
//               <li>
//                 <Link href="/terms" className="text-white/80
// hover:text-white
// hover:translate-x-1
// inline-block
// transition-all
// duration-300">
//                   Terms & Conditions
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Contact */}
//           <div>
//             <h4 className="text-lg
// font-bold
// mb-4
// text-white -ml-6">Contact</h4>
//             <div className="space-y-3 text-sm">
//               <div
// className="
// flex
// gap-4
// p-4
// rounded-2xl
// bg-white/5
// border
// border-white/10
// -ml-6
// "
// >
//                 <MapPin size={18} className="text-[#f6d365] shrink-0 mt-1" />
//                 <p>No 113/A 1st main avalahalli new bda layout 60th feet main road girinagar, Bangalore 560085</p>
//               </div>
//              <div
// className="
// flex
// gap-4
// p-4
// rounded-2xl
// bg-white/5
// border
// border-white/10
// -ml-6
// "
// >
//                 <Phone size={18} className="text-[#f6d365] shrink-0 mt-1" />
//                 <p>+91 9141062999</p>
//               </div>
//  <div
// className="
// flex
// gap-4
// p-4
// rounded-2xl
// bg-white/5
// border
// border-white/10
// -ml-6
// "
// >
//                 <Mail size={18} className="text-[#f6d365] shrink-0 mt-1"  />
//                 <p>support@organichealth.com</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Divider */}
//         <div className="border-t border-white/25 mt-12 pt-3">
//           <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//             <p className="text-sm opacity-75">
//               © {currentYear} K S Enterprises.
// Crafted with care for healthier living.
//             </p>
//           <div className="flex items-center gap-3 mt-3">

//   {/* Facebook */}
//   <Link
//     href="https://facebook.com"
//     target="_blank"
//     className="
//       w-10
//       h-10
//       rounded-full
//       bg-white/10
//       flex
//       items-center
//       justify-center
//       hover:bg-[#1877F2]
//       hover:text-white
//       transition-all
//       duration-300
//     "
//   >
//     <Facebook size={18} />
//   </Link>

//   {/* Instagram */}
//   <Link
//     href="https://instagram.com"
//     target="_blank"
//     className="
//       w-10
//       h-10
//       rounded-full
//       bg-white/10
//       flex
//       items-center
//       justify-center
//       hover:bg-pink-500
//       hover:text-white
//       transition-all
//       duration-300
//     "
//   >
//     <Instagram size={18} />
//   </Link>

//   {/* WhatsApp */}
//   <Link
//     href="https://wa.me/919141062999"
//     target="_blank"
//     className="
//       w-10
//       h-10
//       rounded-full
//       bg-white/10
//       flex
//       items-center
//       justify-center
//       hover:bg-[#25D366]
//       hover:text-white
//       transition-all
//       duration-300
//     "
//   >
//     <FaWhatsapp size={19} />
//   </Link>

//   {/* YouTube */}
//   <Link
//     href="https://youtube.com"
//     target="_blank"
//     className="
//       w-10
//       h-10
//       rounded-full
//       bg-white/10
//       flex
//       items-center
//       justify-center
//       hover:bg-[#FF0000]
//       hover:text-white
//       transition-all
//       duration-300
//     "
//   >
//     <Youtube size={18} />
//   </Link>

// </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }



import Link from 'next/link'
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";

import {
  MapPin,
  Phone,
  Facebook,
  Instagram,
  Mail,
  Youtube,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
   <footer
  className="
    mt-20
    bg-[#173d31]
    text-white
    rounded-t-[10px]
    overflow-hidden
  "
>
      {/* Main footer content */}
     <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
       <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
         <div className="text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-3 mb-5">

  <Image
    src="/images/logo.png"
    alt="KS Enterprises"
    width={70}
    height={70}
    className="w-16 h-16 object-contain"
  />

  <div>

    <h3 className="text-2xl font-bold">
      K S Enterprises
    </h3>

    <p className="text-sm text-green-100">
      Organic & Natural Products
    </p>

  </div>

</div>
           <p className="leading-5 text-white/80 text-sm max-w-md mx-auto md:mx-0">
  We provide premium wood-pressed oils, pure ghee,
  honey, butter and healthy foods that are traditionally
  prepared without chemicals or preservatives.
</p>
            <p className="leading-5 text-white/80 text-xs opacity-75 mt-2">Certified Organic • Ayurvedic Grade • Traditionally Made</p>
          </div>


{/* Mobile Links Wrapper */}
<div className="grid grid-cols-2 gap-8 md:contents">
          {/* Categories */}
          <div className="ml-0 md:ml-16 text-center md:text-left">
            <h4 className="text-lg
font-bold
mb-4
text-white">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products?category=oils" className="text-white/80
hover:text-white
hover:translate-x-1
inline-block
transition-all
duration-300">
                  Wood-Pressed Oils
                </Link>
              </li>
              <li>
                <Link href="/products?category=ghee" className="text-white/80
hover:text-white
hover:translate-x-1
inline-block
transition-all
duration-300">
                  Ghee 
                </Link>
              </li>
               <li>
                <Link href="/products?category=butter" className="text-white/80
hover:text-white
hover:translate-x-1
inline-block
transition-all
duration-300">
                  Butter 
                </Link>
              </li>
              <li>
                <Link href="/products?category=honey" className="text-white/80
hover:text-white
hover:translate-x-1
inline-block
transition-all
duration-300">
                  Honey 
                </Link>
              </li>
              <li>
                <Link href="/products?category=healthy-foods" className="text-white/80
hover:text-white
hover:translate-x-1
inline-block
transition-all
duration-300">
                  Healthy Foods
                </Link>
              </li>

               <li>
                <Link href="/products?category=dry-fruits" className="text-white/80
hover:text-white
hover:translate-x-1
inline-block
transition-all
duration-300">
                  Dry Fruits
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div className="text-center md:text-left">
            <h4 className="text-lg
font-bold
mb-4
text-white">Information</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-white/80
hover:text-white
hover:translate-x-1
inline-block
transition-all
duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-white/80
hover:text-white
hover:translate-x-1
inline-block
transition-all
duration-300">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-white/80
hover:text-white
hover:translate-x-1
inline-block
transition-all
duration-300">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-white/80
hover:text-white
hover:translate-x-1
inline-block
transition-all
duration-300">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-white/80
hover:text-white
hover:translate-x-1
inline-block
transition-all
duration-300">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cancellation" className="text-white/80
hover:text-white
hover:translate-x-1
inline-block
transition-all
duration-300">
                  Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/refund" className="text-white/80
hover:text-white
hover:translate-x-1
inline-block
transition-all
duration-300">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
          </div>

          {/* Contact */}
         <div className="text-center md:text-left">
            <h4 className="text-lg font-bold mb-4 text-white text-center md:text-left ml-0 md:-ml-6">Contact</h4>
            <div className="space-y-3 text-sm">
              <div
className="
flex
gap-4
p-4
rounded-2xl
bg-white/5
border
border-white/10

"
>
                <MapPin size={18} className="text-[#f6d365] shrink-0 mt-1" />
                <p>No 113/A 1st main avalahalli new bda layout 60th feet main road girinagar, Bangalore 560085</p>
              </div>
             <div
className="
flex
gap-4
p-4
rounded-2xl
bg-white/5
border
border-white/10

"
>
                <Phone size={18} className="text-[#f6d365] shrink-0 mt-1" />
                <p>+91 9141062999</p>
              </div>
 <div
className="
flex
gap-4
p-4
rounded-2xl
bg-white/5
border
border-white/10
"
>
                <Mail size={18} className="text-[#f6d365] shrink-0 mt-1"  />
                <p>support@kswoodpressedoil.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/25 mt-12 pt-3">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-75">
              © {currentYear} K S Enterprises.
Crafted with care for healthier living.
            </p>
          <div className="flex items-center gap-3 mt-3">

  {/* Facebook */}
  <Link
    href="https://www.facebook.com/share/19c8zAhUXW/"
    target="_blank"
    className="
      w-10
      h-10
      rounded-full
      bg-white/10
      flex
      items-center
      justify-center
      hover:bg-[#1877F2]
      hover:text-white
      transition-all
      duration-300
    "
  >
    <Facebook size={18} />
  </Link>

  {/* Instagram */}
  <Link
    href="https://www.instagram.com/kswoodpressedoil?hvrq=MXFjbzV0aDI3czg3Yw%3D%3D"
    target="_blank"
    className="
      w-10
      h-10
      rounded-full
      bg-white/10
      flex
      items-center
      justify-center
      hover:bg-pink-500
      hover:text-white
      transition-all
      duration-300
    "
  >
    <Instagram size={18} />
  </Link>

  {/* WhatsApp */}
  <Link
    href="https://wa.me/919141062999"
    target="_blank"
    className="
      w-10
      h-10
      rounded-full
      bg-white/10
      flex
      items-center
      justify-center
      hover:bg-[#25D366]
      hover:text-white
      transition-all
      duration-300
    "
  >
    <FaWhatsapp size={19} />
  </Link>

  {/* YouTube */}
  {/* <Link
    href="https://youtube.com"
    target="_blank"
    className="
      w-10
      h-10
      rounded-full
      bg-white/10
      flex
      items-center
      justify-center
      hover:bg-[#FF0000]
      hover:text-white
      transition-all
      duration-300
    "
  >
    <Youtube size={18} />
  </Link> */}

</div>
          </div>
        </div>
      </div>
    </footer>
  )
}

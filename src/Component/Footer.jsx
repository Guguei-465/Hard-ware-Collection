import 'bootstrap/dist/js/bootstrap.bundle.min';
import React from 'react'


const Footer = () => {
  return (
    <footer className="bg-dark text-light mt-5">
      <div className="container py-4">
        <div className="row">

          {/* Brand / About */}
          <div className="col-md-4 mb-3">
            <h5>Hardware Collection</h5>
            <p className="small">
              Building modern buildings with great products that are acailable here.
            </p>
          </div>

          {/* Links */}
          <div className="col-md-4 mb-3">
            <h5>Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/about" className="text-light text-decoration-none">About</a></li>
              <li><a href="/products" className="text-light text-decoration-none">Hardwares</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-3">
            <h5>Adress</h5>
            <p className="small mb-1">Email: ryackson@gmail.com</p>
            <p className="small mb-1">Phone: +21190023423</p>
            <p className="small">Location: Bor Town</p>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-secondary text-center py-2">
        <small>
          © {new Date().getFullYear()} Hardware Collection. @All rights reserved.
        </small>
      </div>
    </footer>
  )
}

export default Footer
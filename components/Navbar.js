import Link from 'next/link';

export default function Navbar() {
 return (
    <nav class="navbar navbar-expand-lg" style={{backgroundColor: "#e1f1d1ff"}}>
  <div class="container-fluid">
    <Link href="/" class="navbar-brand" >Home</Link>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
     
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
             
        <li class="nav-item">
          <Link href="/Experience" class="nav-link" >Experience</Link>
        </li>
        
        

        
      </ul>
      
    </div>
  </div>
</nav>
 )
}
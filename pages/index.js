import main from '@/components/main';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (

<>





<Navbar />

<h1 style={{marginLeft: '25px'}}>  Jordan Campbell</h1>
<br>
</br>

<h2 style={{marginLeft: '25px'}}> About Me </h2>

<p style={{marginLeft: '37px', marginRight: '600px'}}>
 Motivated and detail-oriented Computer Programming and Analysis graduate with strong foundation in software development, database management, and problem-solving. Excited to 
 apply the skills I have acquired while expanding professional experience in a collaborative environment

</p>

<h2 style={{marginLeft: '25px'}}> Skills </h2>

<p>

</p>



<div class="row row-cols-1 row-cols-md-3 g-4" style={{width: '2000px', marginLeft: '25px'}} >
  <div class="col">
    <div class="card">
      <div class="card-body">
        <h4 class="card-title"> <b>Basic Skills</b> </h4>
        <p class="card-text">
          - Honest and reliable <br></br>
          - Enjoy working with people <br></br>
          - Good math skills <br></br>
          - Good organization skills <br></br> 
          - Creative <br></br>
          - Work well in a team <br></br>
          - Good work ethic <br></br>
          - Adapt easily to different situation <br></br> </p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card">
      <div class="card-body">
        <h5 class="card-title"> <b>Tech Skills</b></h5>
        <p class="card-text">
- Graduate of class 2025 <br></br>
- Created Java script programs using visual Studio Code<br></br>
- Created C programs Visual Studio <br></br>
- Managed database’s using Oracle SQL <br></br>
- Managed systems hardware and resources using Linux <br></br>
- Created pseudo codes and flowcharts to solve problems <br></br>
- Created static and dynamic websites using Java script, HTML, CSS and Next.js <br></br>
- Created video games using Unity <br></br>
- Created computer graphics using C++ <br></br>
- Created applications using JavaFX and Scene builder <br></br></p>
      </div>
    </div>
  </div>
</div>

<h1 style={{marginLeft: '25px'}} > Tools </h1>

<div class="row row-cols-1 row-cols-md-3 g-4" style={{width: '888px', marginLeft: '25px'}} >
  <div class="col">
    <div class="card">
      <img src="/bootstrap.jpeg" class="card-img-top" alt="..." style={{width: '270px', height: '170px'}}/>
      <div class="card-body">
        <h5 class="card-title"> Bootstrap </h5>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card">
      <img src="/React.jpg" class="card-img-top" alt="..." style={{width: '270px', height: '170px'}} />
      <div class="card-body">
        <h5 class="card-title">React</h5>
      </div>
    </div>
  </div>
</div>
</>



  )
}

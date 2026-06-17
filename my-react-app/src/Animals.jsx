function Hello()
{
    return (
        <p style ={{Textalign:"left"}}>Hello</p>
);
}
function Galaxy(props)
{
    return (
        <>
        <div style={{
            textAlign:"left"
        }}>
        <h4>Name:{props.name}</h4>
        <h4>process:{props.process}</h4>
        </div>
        </>

    );  
}
function Star()
{
    return (
        <Galaxy name="sun"></Galaxy>
    );

}
function Summary(props){
    return(
        <p>Bachelors degree: Commonly in Computer Science, Information Technology, Electronics, or related fields.

Masters degree: Often preferred for specialized roles (AI, Data Science, Cybersecurity).

Certifications: Industry-recognized credentials like AWS, Microsoft Azure, Google Cloud, Cisco, or PMP add strong value.

Internships: Practical exposure through projects or internships in tech companies.

🛠️ Skills
Programming languages:{props.job} Proficiency in Java, Python, C++, JavaScript, or Go.

Cloud computing: {props.skill1}Experience with AWS, Azure, or Google Cloud.

Data skills: SQL, data visualization tools, and machine learning basics.

Problem-solving: Strong analytical and logical reasoning.

Soft skills: Communication, teamwork, adaptability, and leadership potential.

</p>

    );
}
function Profile (){
    return(
        <Summary job="animaator"
        company="garena"
        skill1="unreal engine"
        skill2="Blender"
        skill3="graphic designer">

        </Summary>
    )

}
function Animals(){
    return (
        <>
        
        <h1>Animals</h1>
        <div style={{ display:"flex",gap:"20px"}}>
        <p style={{textAlign:"justify"}}>

        Animals first appeared in the fossil record in the late Cryogenian period 
            and diversified in the subsequent Ediacaran period in what is known as the Avalon explosion.
             Nearly all modern animal phyla first appeared in the fossil record as 
             marine species during the Cambrian explosion,
             which began around 539 million years ago (Mya),
            and most classes during the Ordovician radiation 485.4 Mya.
            Common to all living animals, 6,331 groups of genes have been identified
            that may have arisen from a single common ancestor that lived about 
            650 Mya during the Cryogenian period.
            </p>
            <img style={{width:"100px"}}
            src="https://i.pinimg.com/736x/a5/78/03/a57803e6f37f73382bf89b007a4b5954.jpg" alt="animal" />
            </div>
            
            <Star></Star>
            <Profile></Profile>
            <Hello></Hello>
        </>
    );
}
export default Animals;
export default function UserCard(user) {
    const name = user?.name ?? "Unknown user";
    const email = user?.email ?? "No email avaliable";
    const city = user?.address?.city ?? "Unknown city";
    const company = user?.company?.name ?? "No company avaliable";

    return ` 
    <section class = "user-card">
    <h2> ${name} </h2>
    <p> Email: ${city} </p>
    <p> Company: ${company} </p>
    </section>
    
  `;
}

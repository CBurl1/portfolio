import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Home2() {
  return <section className="anecdote">
    <Container>
      <h2>Where did the product photos go?</h2>
      <div>
        <p>At Historia Emporium, thousands of product images went missing in Veeqo. I traced the broken links back to an old Magento image cache.</p>
        <p>I used Veeqo’s API to remove the dead links instead of going through listings one at a time.</p>
        <Link to="/about">More about my work →</Link>
      </div>
    </Container>
  </section>;
}

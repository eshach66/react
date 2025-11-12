// import React from 'react';
import styled from 'styled-components';

const Button = styled.button`
  color: orange;
  background-color: green;
  margin: 20px;
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
`;

const Paragraph = styled.p`
  font-size: 20px;
  line-height: 1.5;
  color: orange;
  margin: 16px 0;
  font-family: 'Arial, sans-serif';
background-color: black;

  @media (max-width: 786px) {
    font-size: 20px;
  }
`;

function Style() {
  return (
    <div>
      <Button>Submit</Button>

      <Paragraph>
        Style.js is a popular JavaScript library used for styling web applications by leveraging the power of CSS-in-JS. It allows developers to write CSS styles directly within JavaScript files, promoting better modularity and maintainability of styles.
      </Paragraph>
    </div>
  );
}

export default Style;

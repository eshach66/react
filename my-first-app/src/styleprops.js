import styled from "styled-components";

function Styled() {
  const Button = styled.button`
    background: ${(props) => (props.primary ? "#261da7ff" : "green")};
    color: ${(props) => (props.primary ? "yellow" : "#261da7ff")};
    font-size: 16px;
    padding: 10px 20px;
    border: 2px solid #261da7ff;
    border-radius: 15px;
    cursor: pointer;
  `;

  return (
    <div>
      <Button primary>Primary Button</Button>
      <Button>Secondary Button</Button>
    </div>
  );
}

export default Styled;

import styled from "@emotion/styled";


const Button = styled.button`
  min-height: 50px;
  width: 290px;
  margin-top: 22px;
  padding: 12px 24px;
  border: 0;
  border-radius: 7px;
  background-color: #1672f7;
  color: white;
  font-size: 16px;
  &:hover {
    background-color: #075fdc;
  }
`;

type TestSubmitProps = {
  text: string;
}


export function TestSubmit({text}: TestSubmitProps) {
    return(
        <Button type='submit'>{text}</Button>
    )
}

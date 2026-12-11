import type { AnswerOptionProps } from "../../types/testRun";
import styled from "@emotion/styled";
const Option = styled.label`
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 12px;
    border-radius: 8px;
    background-color: white;
    line-height: 1.5;
    border: 1px solid transparent;

    cursor: pointer;

    input{
        flex-shrink: 0;
        width: 17px;
        height: 17px;
        margin: 3px 0 0;
        accent-color: #1672f7;
    }

    &:hover {
        border-color: #b8d5ff;
    }

    &:has(input:checked){
        background-color: #f0f7ff;
        border-color: #b8d5ff;
    }
`;

export function AnswerOption({type, name, value, text} : AnswerOptionProps){
    return(

        <Option>
            <input type={type} name={name} value={value} />
            <span>{text}</span>
        </Option>
    )
}
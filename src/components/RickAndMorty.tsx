import type {Characters} from "../types/Characters.ts";
import styled from "styled-components";

const StyledDiv=styled.div<{sp: string}>`
    background-color: ${(props)=>props.sp==="Human"?"blue":"green"};
    width: 50%;
    text-align: center;
    color: brown;
`

export default function RickAndMorty(props:{data:Characters[]}){

    return(
        <>
            {
                props.data.map((char)=>
                    <StyledDiv key={char.id} sp={char.species}>
                        <h2>{char.name}</h2>
                        <img src={char.image} alt={char.name}/>
                    </StyledDiv>
                )
            }
        </>
    );
}
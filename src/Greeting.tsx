interface GreetingProps {
    name: string;
    age?: number;
}

function Greeting({ name, age }: GreetingProps) {
    return (
        <p>
            Hello, {name}!
            {age && <span>You are {age} years old. </span>}
        </p>
    );
}

export default Greeting;
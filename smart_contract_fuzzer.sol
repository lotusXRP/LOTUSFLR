// contracts/TestContract.sol
contract TestContract {
    uint256 public counter;

    function increment() public {
        counter++;
    }

    function reset() public {
        require(counter < 10, "Counter too high!");
        counter = 0;
    }
}
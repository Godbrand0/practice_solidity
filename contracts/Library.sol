// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

library Storage {
    struct Student{
        string name;
        uint age;
        address owner;
        uint256 UID;
    }
    error NOT_VALID();
}
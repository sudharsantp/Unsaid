import assert from 'node:assert/strict';import {maskContacts} from '../worker/filter.ts';
for(const value of ['@hello','person@example.com','name@okaxis','https://example.com/a','example . com','instagram dot com','bit.ly/abc','+91 98765 43210','9876543210','insta: hello_world','telegram username is hello_world','example.in','example.org','example.net'])assert.ok(maskContacts(value).includes('[hidden]'),value);
for(const value of ['Hello 😀 how are you?','I have 2 dogs and 3 cats.','Meet at 7 pm','That is wonderful 💛'])assert.equal(maskContacts(value),value);
console.log('PASS 14 masking cases and 4 normal conversation cases');

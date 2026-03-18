import Int "mo:core/Int";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";

actor {
  type DemoRequest = {
    name : Text;
    email : Text;
    company : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module DemoRequest {
    public func compare(d1 : DemoRequest, d2 : DemoRequest) : Order.Order {
      Int.compare(d1.timestamp, d2.timestamp);
    };
  };

  let demoRequests = Map.empty<Text, DemoRequest>();
  let newsletterSubscribers = Set.empty<Text>();
  var nextDemoId = 0;

  public shared ({ caller }) func addDemoRequest(name : Text, email : Text, company : Text, message : Text) : async () {
    let id = nextDemoId.toText();
    nextDemoId += 1;

    let request : DemoRequest = {
      name;
      email;
      company;
      message;
      timestamp = Time.now();
    };

    demoRequests.add(id, request);
  };

  public shared ({ caller }) func subscribeNewsletter(email : Text) : async () {
    newsletterSubscribers.add(email);
  };

  public query ({ caller }) func getAllDemoRequests() : async [DemoRequest] {
    demoRequests.values().toArray().sort();
  };

  public query ({ caller }) func getAllNewsletterSubscribers() : async [Text] {
    newsletterSubscribers.toArray();
  };
};
